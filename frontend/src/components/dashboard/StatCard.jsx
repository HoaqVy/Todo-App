
const StatCard = ({ title, value, description, icon: Icon, iconColor }) => {
    return (
        <div className=" rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

            <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                    {title}
                </p>

                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${iconColor}`}>
                    <Icon size={20} />
                </div>
            </div>

            <div className="mt-4">
                <h2 className="text-3xl font-bold text-slate-900">
                    {value}
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                    {description}
                </p>
            </div>

        </div>
    );
};

export default StatCard;
