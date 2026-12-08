# レシピ配信バケットの宣言。
#
# Terraform を選んだ理由:
# - `terraform init && terraform validate` が認証情報なしで通る。バケットはまだ存在
#   しない(トークンが無い)ので、作成前に「宣言が壊れていないか」を確かめる手段が要る。
# - Wrangler はバケットを宣言するリソースを持たない。`wrangler r2 bucket` は create /
#   info / delete / list の命令で、あるべき状態を書いて差分を取る形ではない。
#
# 公開設定(r2.dev)はここに置かない。バケットの属性ではなくダッシュボード側の操作で、
# 有効化すると発行される URL をコードに貼る必要があるため、人が行う手順として
# designs/cloudflare-r2-setup.md に書いてある。
#
# 状態ファイルはリポジトリに置かない(.gitignore 済み)。いまは apply した人の手元が
# 状態を持つ。共有の状態置き場が要るようになったら、そこへ移す。

terraform {
  required_version = ">= 1.6"

  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 5.0"
    }
  }
}

provider "cloudflare" {
  # api_token は環境変数 CLOUDFLARE_API_TOKEN から読む。ここに書くと状態に残る。
}

variable "cloudflare_account_id" {
  type        = string
  description = "バケットを持つ Cloudflare アカウントの ID。TF_VAR_cloudflare_account_id で渡す。"

  validation {
    condition     = length(var.cloudflare_account_id) == 32
    error_message = "Cloudflare のアカウント ID は 32 桁の 16 進文字列。"
  }
}

resource "cloudflare_r2_bucket" "recipes" {
  account_id = var.cloudflare_account_id
  name       = "konban-recipes"

  # 端末は日本から取得する。location は作成時にしか効かないので、ここで決めておく。
  location = "apac"
}
