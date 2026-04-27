import Image from "next/image";
import car from "@/components/Cardcar"
import { Button } from "./ui/button";
type Car = {
    id: number;
    name: string;
    type: string;
    price: number;
    fuel: string;
    transmission: string;
    image: string;
};



export default function CarCard({ car }: { car: Car }) {
    return (
        <div className="rounded-xl overflow-hidden bg-white shadow">
            <Image
                src={car.image}
                alt={car.name}
                width={600}
                height={400}
                className="h-60 w-full object-cover"
            />

            <div className="p-6">
                <h3 className="text-xl font-bold">{car.name}</h3>
                <p className="text-gray-500">{car.type}</p>

                <div className="flex justify-between mt-4">
                    <span className="font-bold text-lg text-purple-500">${car.price}</span>
                    <span className="text-sm text-gray-500">/day</span>
                </div>

                <div className="flex justify-between  items-center gap-4 mt-4 text-sm">
                    <div className="flex gap-4">

                        <span>{car.transmission}</span>
                        <span>{car.fuel}</span>
                    </div>
                    <div>
                        <Button>Rent now </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}