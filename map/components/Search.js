var React = require('react');

var Search = React.createClass({

  getInitialState: function () {
    return { value: '' };
  },

  handleChange: function (event) {
    this.setState({ value: event.target.value });
  },

  handleSubmit: function (event) {
    event.preventDefault();
    var address = this.state.value.trim();
    if (address) {
      this.props.onSearch(address);
    }
  },

  render: function () {
    return (
      <form id="geocoding_form" className="form-horizontal" onSubmit={this.handleSubmit}>
        <div className="form-group">
          <div className="col-xs-12 col-md-6 col-md-offset-3">
            <div className="input-group">
              <input
                type="text"
                className="form-control"
                id="address"
                placeholder="Find a location..."
                value={this.state.value}
                onChange={this.handleChange}
              />
              <span className="input-group-btn">
                <button className="btn btn-default" type="submit" aria-label="Search for location">
                  <span className="glyphicon glyphicon-search" aria-hidden="true"></span>
                </button>
              </span>
            </div>
          </div>
        </div>
      </form>
    );
  }

});

module.exports = Search;
