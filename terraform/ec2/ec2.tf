terraform {
  required_version = "~> 1.9"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}
resource "aws_instance" "jump_host" {
  ami           = "ami-09be70e689bddcef5"
  instance_type = "t2.micro"
  key_name = "JumpHost"    
  subnet_id = var.subnet_id    
  security_groups = [var.security_group_id]      
  user_data = file("../User data/jump-start-db.txt")
  associate_public_ip_address = true
  tags = {
    Name = "Jump host"
  }
}
