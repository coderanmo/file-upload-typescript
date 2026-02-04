
import React, { useState, type FormEvent } from "react";
import { RiDeleteBin6Line } from "react-icons/ri";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useParams } from "react-router-dom";
import { uploadFileApi } from "../api/postApi";

/* Types */
const DEFAULT_IMAGE = "https://img.freepik.com/premium-vector/preview-watermark-vector-illustration_875240-2029.jpg";

/* Component */
const AddProduct: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const title = id ? "Edit Product" : "Add Product";
    const [image, setImage] = useState<string>(DEFAULT_IMAGE);
    const [loading, setLoading] = useState<boolean>(false);

    /* Submit */
    const saveProduct = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            setLoading(true);
            const form = e.currentTarget;
            const formData = new FormData(form);
            // Log for debugging
            for (const [key, value] of formData.entries()) {
                console.log(`${key}:`, value);
            }

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const response: any = await uploadFileApi(formData);
            if (response.status === 1) {
                toast.success(response.msg || "Product added successfully!");
                form.reset();
                setImage(DEFAULT_IMAGE);
            } else {
                toast.error(response.msg || "Failed to add product");
            }
        } catch (error: any) { // eslint-disable-line @typescript-eslint/no-explicit-any
            console.error(error);
            toast.error(error.response?.data?.msg || "Server Error!");
        } finally {
            setLoading(false);
        }
    };

    // useEffect(() => {
    //     if (id) {
    //         // Fetch edit data if needed
    //     }
    // }, [id]);

    /* UI */
    return (
        <div className="min-h-screen bg-gray-100 p-4 md:p-8">
            <ToastContainer position="top-right" autoClose={3000} />

            {/* Main Card */}
            <div className="max-w-5xl mx-auto mt-6 bg-white rounded-2xl shadow-xl overflow-hidden">

                {/* Header */}
                <div className="bg-gradient-to-r from-sky-500 to-indigo-600 p-6">
                    <h2 className="text-3xl font-bold text-white">
                        {title}
                    </h2>
                    <p className="text-sky-100 mt-1 text-sm">
                        Manage your product inventory
                    </p>
                </div>

                {/* Form Area */}
                <div className="p-6 md:p-8">
                    <form onSubmit={saveProduct} encType="multipart/form-data">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                            {/* Image Upload */}
                            <div>
                                <h3 className="font-semibold mb-3">
                                    Product Image
                                </h3>
                                <label
                                    htmlFor="upload"
                                    className="relative group flex flex-col items-center justify-center h-64 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer bg-gray-50 hover:border-indigo-500 transition"
                                >
                                    <img
                                        src={image}
                                        alt="Preview"
                                        className="h-44 object-contain rounded-lg"
                                    />
                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white font-medium">
                                        Click to Change
                                    </div>
                                    <input
                                        id="upload"
                                        type="file"
                                        name="productImage"
                                        accept="image/*"
                                        hidden
                                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                            if (e.target.files?.[0]) {
                                                setImage(URL.createObjectURL(e.target.files[0]));
                                            }
                                        }}
                                    />
                                </label>
                                {/* Remove */}
                                <div className="flex justify-center mt-3">
                                    <button
                                        type="button"
                                        onClick={() => setImage(DEFAULT_IMAGE)}
                                        className="flex items-center gap-2 text-sm text-gray-600 hover:text-red-500 transition"
                                    >
                                        <RiDeleteBin6Line size={18} />
                                        Remove Image
                                    </button>
                                </div>
                            </div>

                            {/* Inputs */}
                            <div className="space-y-4">
                                {/* Name */}
                                <div>
                                    <label className="block mb-1 font-medium">Product Name</label>
                                    <input
                                        type="text"
                                        name="productName"
                                        required
                                        placeholder="Enter product name"
                                        className="w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                                    />
                                </div>

                                {/* Price & Stock */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block mb-1 font-medium">Price</label>
                                        <input
                                            type="number"
                                            name="productPrice"
                                            required
                                            placeholder="0.00"
                                            className="w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block mb-1 font-medium">Stock</label>
                                        <input
                                            type="number"
                                            name="productStock"
                                            required
                                            placeholder="0"
                                            className="w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                                        />
                                    </div>
                                </div>

                                {/* Category */}
                                <div>
                                    <label className="block mb-1 font-medium">Category</label>
                                    <input
                                        type="text"
                                        name="productCategory"
                                        required
                                        placeholder="e.g. Electronics"
                                        className="w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                                    />
                                </div>

                                {/* Description */}
                                <div>
                                    <label className="block mb-1 font-medium">Description</label>
                                    <textarea
                                        name="productDescription"
                                        required
                                        rows={3}
                                        placeholder="Product description..."
                                        className="w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none resize-none"
                                    ></textarea>
                                </div>
                            </div>
                        </div>

                        {/* Submit */}
                        <div className="mt-8 flex justify-end">
                            <button
                                type="submit"
                                disabled={loading}
                                className="px-8 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition disabled:opacity-50"
                            >
                                {loading ? "Saving..." : id ? "Update Product" : "Save Product"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddProduct;
