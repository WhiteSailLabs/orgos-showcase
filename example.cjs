const { workforce } = require('./event-projector.js');
const task = { team: [{ station: 'review', status: 'waiting_approval' }] };
console.log(workforce(task));
