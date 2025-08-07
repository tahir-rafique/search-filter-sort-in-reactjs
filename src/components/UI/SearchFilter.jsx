export default function SearchFilter({ search, setSearch, filter, setFilter, countries, setCountries }) {

    const handleSearchChange = (event) => {
        event.preventDefault();
        setSearch(event.target.value);
    }

    const handleFilterChange = (event) => {
        event.preventDefault();
        setFilter(event.target.value);
    }


    // sorting functionality (assending & desenging ).
    const sortCountries = (value) => {
        // never mutate data that's why ...countries
        const sortedCountry = [...countries].sort((a, b) => {
            return value === 'asc'
                ? a.name.common.localeCompare(b.name.common)
                : b.name.common.localeCompare(a.name.common)
        });
        setCountries(sortedCountry)

    }
    return (
        <section className=" flex items-center justify-between py-5 px-2">
            <input
                type="text"
                placeholder="search"
                value={search}
                onChange={handleSearchChange}
                className=" border rounded-md p-2 bg-green-500 outline-none!"
            />

            <div className=" flex items-center gap-4">
                <button
                    onClick={() => sortCountries('asc')}
                    className=" border rounded-md px-3 py-1 hover:bg-green-500 cursor-pointer">Assending</button>
                <button
                    onClick={() => sortCountries('desc')}
                    className=" border rounded-md px-3 py-1 hover:bg-green-500 cursor-pointer">Assending</button>
            </div>

            <select name="" id="" value={filter} onChange={handleFilterChange} className="bg-green-500 border rounded-md w-full max-w-[200px] cursor-pointer p-2 outline-none!">

                <option value="all">All</option>
                <option value="Africa">Africa</option>
                <option value="Americas">Americas</option>
                <option value="Asia">Asia</option>
                <option value="Europe">Europe</option>
                <option value="Oceania">Oceania</option>
            </select>
        </section>
    );
}
