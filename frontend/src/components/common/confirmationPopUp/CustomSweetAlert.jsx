import Swal from "sweetalert2";

const CustomSweetAlert = ({
  title = "Are you sure?",
  text = "This action cannot be undone.",
  confirmButtonText = "Yes, delete",
  cancelButtonText = "Cancel",
}) => {
  return Swal.fire({
    title,
    text,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#dc2626",
    cancelButtonColor: "#64748b",
    confirmButtonText,
    cancelButtonText,
  });
};

export default CustomSweetAlert;
