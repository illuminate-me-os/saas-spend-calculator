"use client";

import { useState } from "react";

interface SaaSService {
  id: string;
  name: string;
  monthlyCost: number;
}

export default function Home() {
  const [services, setServices] = useState<SaaSService[]>([]);
  const [serviceName, setServiceName] = useState("");
  const [monthlyCost, setMonthlyCost] = useState("");

  const addService = () => {
    if (serviceName.trim() && monthlyCost) {
      const cost = parseFloat(monthlyCost);
      if (!isNaN(cost) && cost >= 0) {
        setServices([
          ...services,
          {
            id: Date.now().toString(),
            name: serviceName.trim(),
            monthlyCost: cost,
          },
        ]);
        setServiceName("");
        setMonthlyCost("");
      }
    }
  };

  const removeService = (id: string) => {
    setServices(services.filter((service) => service.id !== id));
  };

  const totalMonthly = services.reduce(
    (sum, service) => sum + service.monthlyCost,
    0
  );
  const totalYearly = totalMonthly * 12;

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            SaaS Spend Calculator
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Track and calculate your monthly SaaS subscriptions
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4">
            Add Service
          </h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              placeholder="Service name (e.g., Netflix)"
              value={serviceName}
              onChange={(e) => setServiceName(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && addService()}
              className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            />
            <input
              type="number"
              placeholder="Monthly cost ($)"
              value={monthlyCost}
              onChange={(e) => setMonthlyCost(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && addService()}
              min="0"
              step="0.01"
              className="w-full sm:w-48 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            />
            <button
              onClick={addService}
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
            >
              Add
            </button>
          </div>
        </div>

        {services.length > 0 && (
          <>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4">
                Your Services
              </h2>
              <div className="space-y-3">
                {services.map((service) => (
                  <div
                    key={service.id}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                  >
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900 dark:text-white">
                        {service.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        ${service.monthlyCost.toFixed(2)}/month
                      </p>
                    </div>
                    <button
                      onClick={() => removeService(service.id)}
                      className="ml-4 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm font-medium"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg shadow-xl p-8 text-white">
              <h2 className="text-2xl font-semibold mb-6">Total Spending</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                  <p className="text-indigo-100 text-sm uppercase tracking-wide mb-2">
                    Monthly Total
                  </p>
                  <p className="text-4xl font-bold">
                    ${totalMonthly.toFixed(2)}
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                  <p className="text-indigo-100 text-sm uppercase tracking-wide mb-2">
                    Yearly Total
                  </p>
                  <p className="text-4xl font-bold">
                    ${totalYearly.toFixed(2)}
                  </p>
                </div>
              </div>
              <div className="mt-6 text-center text-indigo-100 text-sm">
                {services.length} service{services.length !== 1 ? "s" : ""}{" "}
                tracked
              </div>
            </div>
          </>
        )}

        {services.length === 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-12 text-center">
            <div className="text-gray-400 dark:text-gray-500 mb-4">
              <svg
                className="mx-auto h-12 w-12"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No services added yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Start by adding your first SaaS subscription above
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
