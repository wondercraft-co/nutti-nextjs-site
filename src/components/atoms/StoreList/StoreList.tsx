"use client";
import { Store } from "@/utils/sanity";
import { groupByCity } from "@/utils/cities";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDownIcon } from "@radix-ui/react-icons";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

interface IStoreListProps {
  stores: Store[];
}

const StoreList = ({ stores }: IStoreListProps) => {
  const cities = useMemo(() => groupByCity(stores), [stores]);
  const [openCity, setOpenCity] = useState("");

  // City links elsewhere point at /distribuidores#<cityKey>: open that city and bring it into view
  useEffect(() => {
    const openFromHash = () => {
      const key = decodeURIComponent(window.location.hash.slice(1));
      if (!cities.some((c) => c.key === key)) return;
      setOpenCity(key);
      requestAnimationFrame(() => document.getElementById(key)?.scrollIntoView({ block: "start" }));
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [cities]);

  return (
    <div>
      <Accordion.Root
        className="bg-mauve6 rounded-md shadow-black/5"
        type="single"
        collapsible
        value={openCity}
        onValueChange={setOpenCity}
      >
        {cities.map(({ key, name, items: stores }) => {
          return (
            <Accordion.AccordionItem
              className="scroll-mt-28 border-b border-b-yellow/50"
              value={key}
              key={key}
              id={key}
            >
              <Accordion.AccordionTrigger className="group text-xl font-bold p-3 capitalize flex items-center justify-between w-full">
                <div>
                  {name}{" "}
                  <span className="text-b-yellow">({stores.length})</span>
                </div>
                <ChevronDownIcon
                  className="text-violet10 ease-[cubic-bezier(0.87,0,0.13,1)] transition-transform duration-300 group-data-[state=open]:rotate-180"
                  aria-hidden
                />
              </Accordion.AccordionTrigger>
              <Accordion.AccordionContent className=" data-[state=open]:animate-slideDown data-[state=closed]:animate-slideUp overflow-hidden">
                <ul className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-5 pb-5 px-3">
                  {stores.map((store) => (
                    <li key={store._id}>
                      <div className="bg-white shadow-md rounded-lg overflow-hidden border border-gray-200 p-4">
                        <h3 className="font-semibold text-lg">{store.title}</h3>
                        <p>{store.address}</p>
                        <p>
                          <Link
                            className="text-b-green"
                            target="_blank"
                            href={`tel:${store.phone}`}
                          >
                            {store.phone}
                          </Link>
                        </p>
                        {store.url ? (
                          <p>
                            <Link
                              className="text-b-green"
                              href={store.url}
                              target="_blank"
                            >
                              Instagram
                            </Link>
                          </p>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ul>
              </Accordion.AccordionContent>
            </Accordion.AccordionItem>
          );
        })}
      </Accordion.Root>
    </div>
  );
};
export default StoreList;
