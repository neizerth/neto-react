import { use, useEffect, useState, type ReactNode } from "react";

type Pokemon = {
	name: string;
};

type PokemonDataProps = {
	render: (data: Pokemon[]) => ReactNode;
};

export const PokemonData = ({ render }: PokemonDataProps) => {
	const [data, setData] = useState([
		{
			name: "Ditto",
		},
		{
			name: "Pikachu",
		},
	]);

	useEffect(() => {
		fetch("https://pokeapi.co/api/v2/pokemon?limit=10")
			.then((res) => res.json())
			.then((data) => setData(data.results));
	}, []);

	return render(data);
};
