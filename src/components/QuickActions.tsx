interface QuickActionsProps {
  onAction: (message: string) => void;
}

const QUICK_ACTIONS = [
  "How to donate?",
  "Volunteer Opportunities",
  "Sponsor a Child",
  "Visit the Orphanage",
  "About Praja Kirana Trust",
];

const QuickActions = ({ onAction }: QuickActionsProps) => {
  return (
    <div className="px-4 py-3 bg-card border-b border-border overflow-x-auto">
      <div className="flex gap-2">
        {QUICK_ACTIONS.map((action) => (
          <button
            key={action}
            onClick={() => onAction(action)}
            className="quick-action-pill"
          >
            {action}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
