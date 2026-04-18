export default function Article({ params }) {
    return (
        <article className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <h1 className="text-[4rem]">{params.slug}</h1>
        </article>
    )
}
