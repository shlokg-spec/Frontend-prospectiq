const ProductCard = ({ product }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:border-primary hover:shadow-md transition-all">
      <div className="flex items-start justify-between mb-3">
        <h4 className="font-semibold text-text-primary">{product.product}</h4>
        <span className="text-xs px-2 py-1 bg-green-100 text-success rounded font-medium">
          {product.deploymentTime}
        </span>
      </div>

      <div className="space-y-3 text-sm">
        <div>
          <span className="text-text-secondary">Solves:</span>
          <div className="mt-1 space-y-1">
            {product.gapsSolved.map((gap, index) => (
              <div key={index} className="text-text-primary pl-3 border-l-2 border-primary">
                {gap}
              </div>
            ))}
          </div>
        </div>

        <div>
          <span className="text-text-secondary">Pricing:</span>
          <p className="text-text-primary font-medium mt-1">{product.pricing}</p>
        </div>

        <div className="pt-3 border-t border-gray-100">
          <span className="text-text-secondary">ROI:</span>
          <p className="text-success font-medium mt-1">{product.roi}</p>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
