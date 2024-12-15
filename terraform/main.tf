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
    key     = "staging/terraform.tfstate" # staging need to be filled in with the branch name
    region  = "eu-west-3"
    encrypt = true
  }
}