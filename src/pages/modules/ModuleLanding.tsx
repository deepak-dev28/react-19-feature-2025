import { Link } from "react-router-dom";
import { modules } from "./moduleConfig";

export default function ModuleLanding() {
  return (
    <section className="max-w-5xl mx-auto py-10 space-y-6">
      <h2 className="text-3xl font-bold">Available AI Modules</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((mod) => (
          <Link
            key={mod.name}
            to={`/modules/${mod.name}`}
            className="border rounded-lg p-6 shadow hover:scale-[1.02] transition bg-white dark:bg-gray-800"
          >
            <h3 className="text-xl font-semibold mb-2">{mod.title}</h3>
            <p className="text-gray-600 dark:text-gray-400">
              {mod.description}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
