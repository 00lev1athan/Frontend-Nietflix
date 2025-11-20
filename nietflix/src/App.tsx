
import Login from "./login.tsx";
import Movie from "./Movie";

function App() {
    const isLogedIn: boolean = true;

    if (isLogedIn) {
        return (
            <>
                <h1>Nietflix</h1>
                <Movie title="Inception" year={2010} rating={7.7} />
                <Movie title="Peaky Blinders" year={2020} rating={10} />
            </>
        );
    } else {
        return (
            <>
                <Login />
            </>
        );
    }
}

export default App;
