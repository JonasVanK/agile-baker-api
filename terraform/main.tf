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
    region  = "eu-west-3"
    encrypt = true
  }
}