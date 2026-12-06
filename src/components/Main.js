import './Main.css';
import React from 'react';
import MovieList from './MovieList';
import Preloader from './Preloader';

class Main extends React.Component
{
    state =
        {
            movies:[]
        }
    componentDidMount()
            
    {
        fetch('https://www.omdbapi.com/?i=tt3896198&apikey=bbad854d&s=Terminator')
            .then(response => response.json())
            .then(data => this.setState({ movies: data.Search }));
    }
    render()
    {
        return (
            <main>
            {/* <Preloader /> */}
                {
                    this.state.movies.lenght === 0
                    ?
                    <Preloader />
                    :
                    <MovieList movies={this.state.movies} />
                }
            </main>
        )
    }
}
export default Main;