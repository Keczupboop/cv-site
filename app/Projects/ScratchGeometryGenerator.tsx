"use client";

import { useState } from "react"

export default function ScratchGeometryGenerator() {
    //const [Q, setQ] = useState<number | string>(0)

    return (
        <div className="max-w-md mx-auto my-8 p-6 bg-white rounded-2xl shadow-xl border border-gray-100">
            <div className="space-y-4">
                <div className="flex flex-col gap-1.5">
                    {/*Label*/}
                    <label 
                        className="text-lg font-medium text-gray-700">
                        Pobierz projekt na komputer: 
                    </label>

                    {/*Pobieranie projektu*/}
                    <div className="relative">
                        <a
                            className={`w-full px-4 py-2 border rounded-xl bg-blue-600`}
                            href="/files/generator_geo.sb3"
                            download="Klasa8_Łupina_Wojciech_Projekt1.sb3"
                        >
                            Pobierz
                        </a> 
                    </div>
                </div>
            </div>
        </div>
    )
}