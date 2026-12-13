/**
 * ホームのトップカード。中身はマスコットの動きだけで、文字は置かない(designs/130)。
 *
 * 形は `designs/130/03-home-card-anim.svg` そのもの: 342x196 の緑のカードに、月の
 * かすかな円と、320x220 で描かれたマスコットの動き。動きは `motions.ts` の
 * キーフレームを毎フレーム評価して react-native-svg の props にする。react-native-svg
 * は SMIL を再生しないため、designs の `<animate>` はここでは時間から計算する。
 *
 * カードの外では動かさない前提なので、この形はカード専用にしてある。ほかの画面で
 * マスコットを出すときは、動かないロゴ(`assets/icon.png`)を使う。
 */
import { useEffect, useState } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';

import { colors } from '../theme';
import { motions, type MotionId } from './motions';
import { poseAt, type PosedNode } from './pose';
import { motionIdAt } from './schedule';

/**
 * カードの大きさと角丸。designs の `03-home-card-anim.svg`(342x196、rx=22)と同じ。
 * 角丸は theme の刻み(4/8/12)に 22 が無いので、ここで design の値をそのまま持つ。
 */
const CARD = { width: 342, height: 196, radius: 22 } as const;

/** 動きの座標系。designs の `12-mascot-anim.svg` の各パネルの内側(320x220)。 */
const STAGE = { width: 320, height: 220 } as const;

/** 320x220 をカードに収める。03 の SVG の `translate(28.45 0) scale(0.8909)` と同じ。 */
const STAGE_SCALE = CARD.height / STAGE.height;
const STAGE_OFFSET_X = (CARD.width - STAGE.width * STAGE_SCALE) / 2;

/** 1 コマの長さ。120Hz の画面でも描き直しは 60 回/秒までにする。 */
const FRAME_MS = 1000 / 60;

export type MascotCardProps = {
  /** 省略すると、カードを開いた時刻の割り当て(`motionIdAt`)を使う。 */
  motionId?: MotionId;
  style?: StyleProp<ViewStyle>;
};

export function MascotCard({ motionId, style }: MascotCardProps) {
  // 開いた時刻で決める。開いたままでも動きは変わらず、その動きを繰り返す。
  const [openedWith] = useState(() => motionIdAt(new Date()));
  const motion = motions[motionId ?? openedWith];
  const elapsedMs = useElapsedMs();
  const nodes = poseAt(motion, elapsedMs);

  return (
    <View
      style={[styles.card, style]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Svg width="100%" height="100%" viewBox={`0 0 ${CARD.width} ${CARD.height}`}>
        <G transform={`translate(${STAGE_OFFSET_X} 0) scale(${STAGE_SCALE})`}>
          <Circle cx={272} cy={34} r={38} fill="#FFFFFF" fillOpacity={0.05} />
          {nodes.map((node, index) => (
            <Node key={index} node={node} />
          ))}
        </G>
      </Svg>
    </View>
  );
}

/** 経過ミリ秒。カードが画面にある間だけ回る。 */
function useElapsedMs(): number {
  const [elapsedMs, setElapsedMs] = useState(0);

  useEffect(() => {
    const startedAt = Date.now();
    let shownStep = 0;
    let frame = requestAnimationFrame(function tick() {
      const step = Math.floor((Date.now() - startedAt) / FRAME_MS);
      if (step !== shownStep) {
        shownStep = step;
        setElapsedMs(step * FRAME_MS);
      }
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return elapsedMs;
}

/** 評価済みのノードを react-native-svg の要素にする。 */
function Node({ node }: { node: PosedNode }) {
  switch (node.kind) {
    case 'g':
      return (
        <G transform={node.transform} opacity={node.opacity}>
          {node.children.map((child, index) => (
            <Node key={index} node={child} />
          ))}
        </G>
      );
    case 'faces':
      // 出ていない表情は描かない。重みは designs では 0 か 1 なので、切り替えの瞬間
      // 以外は 1 枚だけになる。
      return (
        <G>
          {node.layers.map((layer, index) =>
            layer.opacity > 0 ? (
              <G key={index} opacity={layer.opacity}>
                {layer.face.map((child, childIndex) => (
                  <Node key={childIndex} node={child} />
                ))}
              </G>
            ) : null,
          )}
        </G>
      );
    case 'path':
      return (
        <Path
          d={node.d}
          fill={node.fill}
          stroke={node.stroke}
          strokeWidth={node.strokeWidth}
          strokeLinecap={node.strokeLinecap}
          transform={node.transform}
        />
      );
    case 'circle':
      return (
        <Circle
          cx={node.cx}
          cy={node.cy}
          r={node.r}
          fill={node.fill}
          stroke={node.stroke}
          strokeWidth={node.strokeWidth}
          opacity={node.opacity}
          transform={node.transform}
        />
      );
    case 'ellipse':
      return (
        <Ellipse cx={node.cx} cy={node.cy} rx={node.rx} ry={node.ry} fill={node.fill} transform={node.transform} />
      );
    case 'rect':
      return (
        <Rect
          x={node.x}
          y={node.y}
          width={node.width}
          height={node.height}
          rx={node.rx}
          fill={node.fill}
          transform={node.transform}
        />
      );
    case 'text':
      return (
        <SvgText
          x={node.x}
          y={node.y}
          fontSize={node.fontSize}
          fontWeight={node.fontWeight}
          fill={node.fill}
          transform={node.transform}
        >
          {node.text}
        </SvgText>
      );
  }
}

const styles = StyleSheet.create({
  card: {
    // designs の緑のカード。高さを指定しなければ design の縦横比で決まる。
    aspectRatio: CARD.width / CARD.height,
    backgroundColor: colors.accent,
    borderRadius: CARD.radius,
    overflow: 'hidden',
  },
});
