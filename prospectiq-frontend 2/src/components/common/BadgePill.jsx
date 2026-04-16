const BadgePill = ({ children, variant = 'default' }) => {
  const variants = {
    default: 'bg-gray-100 text-text-secondary',
    primary: 'bg-blue-100 text-primary',
    success: 'bg-green-100 text-success',
    warning: 'bg-amber-100 text-warning',
    danger: 'bg-red-100 text-danger',
    purple: 'bg-purple-100 text-purple-700'
  };

  return (
    <span className={`px-2 py-0.5 rounded text-xs font-medium ${variants[variant]}`}>
      {children}
    </span>
  );
};

export default BadgePill;
