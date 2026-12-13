import './Main.css';
import React from 'react';
import Search from './Search';
import MovieList from './MovieList';
import Preloader from './Preloader';

class Main extends React.Component
{
    state =
        {
            movies: [], 
            totalItems: 0
        }
    componentDidMount()
            
    {
        fetch('https://www.omdbapi.com/?i=tt3896198&apikey=bbad854d&s=Terminator')
            .then(response => response.json())
            .then(data => this.setState({ movies: data.Search ?? null, totalItems: data.totalResults }));
    }
    searchMovie = (str, type='all', page) =>
    {
        fetch(`https://www.omdbapi.com/?i=tt3896198&apikey=bbad854d&s=${str}${type !== 'all' ? `&type=${type}` : ''}${`&page=${page}`}`)
            .then(response => response.json())
            .then(data => this.setState({ movies: data.Search ?? null, totalItems: data.totalResults }));
    }
    render()
    {
        return (
            <main>
                <Search searchMovie={this.searchMovie} totalItems={ this.state.totalItems} />
                {
                    this.state.movies === null ? <h2>Ничего не найдено</h2> :
                    this.state.movies.length === 0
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