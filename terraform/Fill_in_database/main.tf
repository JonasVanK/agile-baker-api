terraform {
  required_version = "~> 1.9"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
  backend "s3" {
    bucket  = "vzw-kompas-tfstate"
    key     = "staging/db/terraform.tfstate" # staging need to be filled in with the branch name
    region  = "eu-west-3"
    encrypt = true
  }
}
data "terraform_remote_state" "environment" {
  backend = "s3"
  config = {
    bucket  = "vzw-kompas-tfstate"
    key     = "staging/terraform.tfstate" # staging need to be filled in with the branch name
    region  = "eu-west-3"
    encrypt = true
  }
}
provider "aws" {
  region     = var.region
  access_key = var.access_key
  secret_key = var.secret_key
}
module "ec2" {
  source = "../ec2"
  subnet_id = data.terraform_remote_state.environment.outputs.subnet_id
  security_group_id = data.terraform_remote_state.environment.outputs.security_group_jump_host_id
}
