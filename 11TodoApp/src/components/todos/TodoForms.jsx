import { useState } from "react";

const TodoForm = ({
  initialValues,
  onSubmit,
  buttonText,
  submitting
}) => {

  const [formData, setFormData] = useState({
    title: initialValues?.title || "",
    description: initialValues?.description || "",
    complete: initialValues?.complete ?? false
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {

    const { name, value, type, checked } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));

    setErrors(prev => ({
      ...prev,
      [name]: ""
    }));
  };

  const validate = () => {

    const newErrors = {};

    const title = formData.title.trim();
    const description = formData.description.trim();

    if (!title) {
      newErrors.title = "Title is required";
    } else if (title.length < 3) {
      newErrors.title = "Minimum 3 characters required";
    } else if (title.length > 100) {
      newErrors.title = "Maximum 100 characters allowed";
    }

    if (!description) {
      newErrors.description = "Description is required";
    } else if (description.length < 10) {
      newErrors.description = "Minimum 10 characters required";
    } else if (description.length > 500) {
      newErrors.description = "Maximum 500 characters allowed";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    onSubmit({
      title: formData.title.trim(),
      description: formData.description.trim(),
      complete: formData.complete
    });
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-xl bg-white p-6 shadow"
    >

      <div>
        <label className="mb-2 block font-medium">
          Todo Title *
        </label>

        <input
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          maxLength={100}
          placeholder="Enter todo title"
          className={inputClass}
        />

        {errors.title && (
          <p className="mt-1 text-sm text-red-600">
            {errors.title}
          </p>
        )}
      </div>

      <div>
        <label className="mb-2 block font-medium">
          Description *
        </label>

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          maxLength={500}
          rows={4}
          placeholder="Enter todo description"
          className={inputClass}
        />

        {errors.description && (
          <p className="mt-1 text-sm text-red-600">
            {errors.description}
          </p>
        )}
      </div>

      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          name="complete"
          checked={formData.complete}
          onChange={handleChange}
          className="h-5 w-5 accent-blue-600"
        />

        <span className="font-medium">
          Mark as completed
        </span>
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {submitting ? "Please wait..." : buttonText}
      </button>

    </form>
  );
};

export default TodoForm;