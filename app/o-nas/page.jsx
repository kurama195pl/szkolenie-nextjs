import Card from "@/components/Card";
import ClickCounter from "@/components/ClickCounter";

export default function About() {
    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <h1 className="text-[4rem]">O nas</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card
                    title="Nasza misja"
                    description="Naszą misją jest dostarczanie wysokiej jakości produktów i usług, które spełniają oczekiwania naszych klientów. Dążymy do ciągłego doskonalenia i innowacji, aby być liderem w naszej branży."
                />

                <Card
                    title="Nasze wartości"
                    description="Nasze wartości to uczciwość, zaangażowanie, szacunek i współpraca. Wierzymy, że te wartości są fundamentem naszego sukcesu i relacji z klientami oraz partnerami biznesowymi."
                />
                <Card 
                    title="Nasz zespół"
                    description="Nasz zespół składa się z doświadczonych profesjonalistów, którzy są pasjonatami swojej pracy. Wspólnie pracujemy nad osiągnięciem naszych celów i zapewnieniem najlepszych rozwiązań dla naszych klientów."
                />
            </div>

            <div className="mx-4">
                <ClickCounter />
            </div>
        </div>
    )
}