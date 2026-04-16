const PersonCard = ({ person, showEvidence = false }) => {
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <div className="flex items-start gap-3">
        <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-semibold flex-shrink-0">
          {getInitials(person.name)}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-text-primary truncate">{person.name}</h4>
          <p className="text-sm text-text-secondary mt-0.5">{person.title}</p>
          {person.agenda && (
            <p className="text-xs text-text-tertiary mt-2 leading-relaxed">{person.agenda}</p>
          )}
          {showEvidence && person.reasoning && (
            <div className="mt-3 pt-3 border-t border-gray-100">
              <p className="text-xs text-text-secondary">
                <span className="font-medium">Why:</span> {person.reasoning}
              </p>
            </div>
          )}
          {person.approach && (
            <div className="mt-2 p-2 bg-primary-light rounded text-xs text-text-primary">
              <span className="font-medium">Approach:</span> {person.approach}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PersonCard;
