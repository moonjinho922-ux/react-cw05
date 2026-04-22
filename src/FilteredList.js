import React, { Component } from 'react';
import List from './List';
import { DropdownButton, Dropdown } from 'react-bootstrap';

class FilteredList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      search: '',
      type: 'All'
    };
  }

  onSearch = (event) => {
    this.setState({ search: event.target.value });
  };

  onFilter = (eventKey) => {
    this.setState({ type: eventKey });
  };

  filterItem = (item) => {
    const itemSearch = item.name.toLowerCase();
    const searchThis = this.state.search.toLowerCase();
    const matchesSearch = itemSearch.search(searchThis) !== -1;
    const matchesType =
      this.state.type === 'All' || item.type === this.state.type;

    return matchesSearch && matchesType;
  };

  render() {
    const filteredItems = this.props.items.filter(this.filterItem);

    return (
      <div>
        <input
          type='text'
          placeholder='Search'
          value={this.state.search}
          onChange={this.onSearch}
        />

        <DropdownButton title='Filter' id='filter' onSelect={this.onFilter}>
          <Dropdown.Item eventKey='All'>All</Dropdown.Item>
          <Dropdown.Item eventKey='Fruit'>Fruit</Dropdown.Item>
          <Dropdown.Item eventKey='Vegetable'>Vegetable</Dropdown.Item>
        </DropdownButton>

        <List items={filteredItems} />
      </div>
    );
  }
}

export default FilteredList;