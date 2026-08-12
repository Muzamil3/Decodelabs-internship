let enquiries = [];
let nextId = 1;

function getNextId() {
  return nextId++;
}

module.exports = {
  enquiries,
  getNextId
};
