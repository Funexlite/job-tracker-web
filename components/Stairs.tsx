const steps = [
    { label: "Applied", height: "h-20", shade: "bg-white/15" },
    { label: "Interview", height: "h-36", shade: "bg-white/30" },
    { label: "Offer", height: "h-52", shade: "bg-lime" },
];

function Stairs() {
    return (
        <div aria-hidden="true" className="flex items-end gap-3">
            {steps.map((step) => (
                <div key={step.label} className="flex-1">
                    <div className={`${step.height} ${step.shade} rounded-t-2xl`} />
                    <p className="mt-2 text-sm text-white/70">{step.label}</p>
                </div>
            ))}
        </div>
    );
}

export default Stairs