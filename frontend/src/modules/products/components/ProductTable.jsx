import { Trash2 } from "lucide-react";
import { formatDate } from "@/utils";

const ProductTable = ({ products = [], onDelete, deleting }) => {
  if (!products.length) {
    return (
      <div className="panel px-6 py-16 text-center">
        <p className="font-display text-lg font-semibold text-slateink-800">
          No products found
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Try adjusting filters or add a new product.
        </p>
      </div>
    );
  }

  return (
    <div className="panel overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50/80 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Product name</th>
              <th className="px-4 py-3 font-semibold">Categories</th>
              <th className="px-4 py-3 font-semibold">Quantity</th>
              <th className="px-4 py-3 font-semibold">Added on</th>
              <th className="px-4 py-3 font-semibold text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr
                key={product._id}
                className="border-b border-slate-100 last:border-0 hover:bg-slate-50/60"
              >
                <td className="px-4 py-3">
                  <div className="font-semibold text-slateink-900">{product.name}</div>
                  <div className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                    {product.description}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1.5">
                    {(product.categories || []).map((cat) => (
                      <span
                        key={cat._id || cat}
                        className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700"
                      >
                        {cat.name || cat}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3 font-medium text-slateink-800">
                  {product.quantity}
                </td>
                <td className="px-4 py-3 text-slate-600">
                  {formatDate(product.createdAt)}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    disabled={deleting}
                    onClick={() => onDelete(product)}
                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                  >
                    <Trash2 size={15} />
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductTable;
