const { table, swap, findCollisions } = require('./helpers')

module.exports = function (entity) {
  const result = [
    entity[0].slice(),
    entity[1].slice()
  ]
  const constraints = this.userData.constraints
  const bookables = this.userData.bookables
  const timetable = table(...entity)
  const collisions = constraints.reduce((acc, constraint) =>
    acc.concat(findCollisions(timetable, constraint)), [])
  // a pair constraint reports "a,b", a function constraint may report one name,
  // so pick among the names the collision actually has
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]
  const randomCollision = collisions.length > 0
    ? pick(pick(collisions).split(','))
    : pick(bookables)
  const i = result[1].findIndex((bookable) => bookable === randomCollision)
  let j = Math.floor(Math.random() * (result[1].length - 1))
  if (j >= i) j++
  swap(result[1], i, j)
  return result
}
