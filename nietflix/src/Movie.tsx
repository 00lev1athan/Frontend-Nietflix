
export interface MovieProps {
    title: string;
    year: number;
    rating?: number;
}

const Movie: React.FC<MovieProps> = ({ title, year, rating }) => {
    return (
        <div>
            <h2>{title}</h2>
        <p>Year: {year}</p>
    {rating !== undefined && <p>Rating: {rating}/10</p>}
    </div>
);
};

export default Movie;





