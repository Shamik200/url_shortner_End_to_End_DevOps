terraform {
  required_providers {
    null = {
      source  = "hashicorp/null"
      version = ">= 3.0.0"
    }
  }
}

// Local-mode Terraform
// This lightweight configuration runs `kubectl apply -f ../kubernetes`
// against your local kubeconfig so you can deploy the manifests to
// a local cluster (minikube, kind, Docker Desktop, etc.) without AWS.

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
    # Run kubectl to apply all manifests in the sibling 'kubernetes' folder
    command = "kubectl apply -f ${path.module}/../kubernetes --kubeconfig=${var.kubeconfig}"
  }

  # NOTE: Destroy-time provisioners cannot reference module variables in
  # Terraform. To avoid invalid references, we do not run kubectl delete
  # automatically during `terraform destroy`. To remove the manifests run:
  #
  #   kubectl delete -f ../kubernetes --kubeconfig=~/.kube/config
  #
  # This keeps the Terraform config simple and avoids potential dependency
  # cycles during destroy.
}

output "local_apply_info" {
  value = "If apply_manifests=true, kubectl was executed against ${var.kubeconfig}. Ensure a local Kubernetes cluster (minikube, kind, Docker Desktop) is running. To skip applying manifests use -var='apply_manifests=false'."
}