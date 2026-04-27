"use client";

import { useState } from "react";
import { cars } from "@/lib/car";
import CarCard from "@/components/Cardcar";

export default function Home() {
  const [filter, setFilter] = useState("All");

  const filteredCars =
    filter === "All"
      ? cars
      : cars.filter((car) => car.type === filter);

  return (
    <main className="p-8 max-w-7xl mx-auto mt-20">

      {/* Title */}
      <h1 className="text-5xl font-bold mb-8">
        The <span className="text-5xl font-bold text-purple-500">Fleet</span>
        <p className="text-sm mt-2 text-gray-600">
          Lorem ipsum dolor sit amet consectetur <br /> adipisicing elit. us ea quod.
          Lorem ipsum dolor sit amet consectetur  adipisicing elit. us ea quod.
        </p>
      </h1>

      {/* Filters */}
      <div className="flex gap-4 mb-10">
        {["All", "Sedan", "SUV", "Sports"].map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`px-4 py-2 rounded-full ${
              filter === item
                ? "bg-black text-white"
                : "bg-gray-200"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Cars Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </main>
  );
}