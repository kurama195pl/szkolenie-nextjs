export default function Card ({ title, description }) {
    return (
        <div className="w-full max-w-sm p-6 bg-white rounded-lg shadow-md dark:bg-zinc-800 hover:bg-zinc-100">
            <h2 className="text-2xl font-[800] mb-2 text-[#fff] dark:text-zinc-200">{title}</h2>
            <p className="text-zinc-600 dark:text-zinc-400">{description}</p>
        </div>
    )   
}