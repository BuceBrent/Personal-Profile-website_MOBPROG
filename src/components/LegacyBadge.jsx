import React, { Component } from 'react';

// Class component (ES6 class): the status line shown under my name.
class LegacyBadge extends Component {
  constructor(props) {
    super(props);
    this.state = { items: ['BSIT', '2nd year', 'APC', 'MOBPROG', 'IT252'] };
  }
  render() {
    return (
      <p className="meta" title="Student status">
        {this.state.items.join(' | ')}
      </p>
    );
  }
}

export default LegacyBadge;
