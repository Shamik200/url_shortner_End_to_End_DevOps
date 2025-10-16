terraform {
  required_providers {
    null = {
      source  = "hashicorp/null"
      version = ">= 3.0.0"
    }
  }
}

provider "null" {}

variable "kubeconfig" {
  type    = string
  default = "~/.kube/config"
  description = "Path to kubeconfig file to use for kubectl commands"
}

variable "apply_manifests" {
  type    = bool
  default = true
  description = "If true, terraform apply will run kubectl apply against the local manifests"
}

resource "null_resource" "apply_k8s" {
  count = var.apply_manifests ? 1 : 0

  provisioner "local-exec" {
    command = "kubectl apply -f ${path.module}/../kubernetes"
  }

}

output "local_apply_info" {
  value = "If apply_manifests=true, terraform ran 'kubectl apply -f ../kubernetes'. Ensure a local Kubernetes cluster (minikube, kind, Docker Desktop) is running and kubectl is configured. To skip applying manifests use -var='apply_manifests=false'."
}