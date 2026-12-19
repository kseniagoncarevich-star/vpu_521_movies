import './Search.css';
import React from 'react';

class Search extends React.Component
{
    state =
        {
            search: "",
            type: "all",
            page: 1
        }
    handleKey = (event) =>
    {
        if (event.key === 'Enter')
        {
            this.props.searchMovie
                (
                    this.state.search, 
                    this.state.type
                );
        }
    }
    handleFilter = (event) =>
    {
        this.setState
            (
                () => ({ type: event.target.dataset.type }),
                () => { this.props.searchMovie(this.state.search, this.state.type); }
            );
    }
    prevPage = () =>
    {
        this.setState
        (
            () => (this.state.page > 1 ? { page: this.state.page - 1 } : { page: 1 }),
            () => { this.props.searchMovie(this.state.search, this.state.type, this.state.page) }
        )
    }
    nextPage = () =>
    {
        this.setState
        (
            () => ({ page: this.state.page + 1 }),
            () => { this.props.searchMovie(this.state.search, this.state.type, this.state.page) }
        )
    }
    setPage = (number) =>
    {
        this.setState
        (
            () => ({ page: number }), 
            () => (this.props.searchMovie(this.state.search, this.state.type, this.state.page))
        )
    }
    render()
    {
        let itemsPerPage = 10;
        let totalPages = this.props.totalItems / itemsPerPage;
        let numbers = [];
        for (let i = 0; i < totalPages; i++)
        {
            numbers.push(i)
        }
        return (
            <>
                <div className="search">
                    <input type="search"
                        placeholder="Поиск"
                        value={this.state.search}
                        onChange={(e) => this.setState({ search: e.target.value })}
                        onKeyUp={ this.handleKey}
                    />
                </div>
                <div className="radio">
                    <label><input type="radio" name="category" data-type="all"    onChange={ this.handleFilter} />All    </label>
                    <label><input type="radio" name="category" data-type="movie"  onChange={ this.handleFilter} />Movies </label>
                    <label><input type="radio" name="category" data-type="series" onChange={ this.handleFilter} />Series </label>
                    <label><input type="radio" name="category" data-type="game"   onChange={ this.handleFilter} />Games  </label>
                </div>
                <div className="pagination">
                    <button className="btn" onClick={this.prevPage}>Prev</button>
                    <div className="pages">
                        {
                            numbers.map
                            (
                                (element, index) =>
                                (
                                    index === 0 ? "":
                                    <button className={index === this.state.page ? "btn current-page" : "btn"}
                                        key={index}
                                        onClick={() => (this.setPage(element))}>
                                
                                        {element}

                                    </button>
                                )
                            )
                        }
                    </div>
                    {
                        this.state.page < numbers.length - 1 ?
                        <button className="btn" onClick={this.nextPage}>Next</button> :
                        <button className="btn invisible" onClick={this.nextPage}>Next</button>
                    }
                </div>
            </>
        )
    }
}
export default Search;
