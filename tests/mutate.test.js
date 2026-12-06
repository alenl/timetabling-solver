const tape = require('tape')
const mutate = require('../src/mutate')
const helpers = require('../src/helpers')

tape('mutate mutates a timetable targeting a collision', (assert) => {
  assert.plan(4)
  const context = {
    userData: {
      helpers,
      constraints: [['1', '7']]
    }
  }
  const data = ['abcdef'.split(''), '12345678'.split('')]
  const [slots, bookables] = mutate.call(context, data)
  assert.deepEqual(new Set(slots), new Set(data[0]))
  assert.deepEqual(new Set(bookables), new Set(data[1]))
  assert.notDeepEqual(bookables, data[1])
  assert.equal(bookables[0] !== 1 || bookables[6] !== 7, true)
})

tape('mutate keeps every bookable when a function constraint reports one name', (assert) => {
  const bookables = ['Tennis', 'Climbing']
  const context = {
    userData: {
      bookables,
      constraints: [() => ['Climbing']]
    }
  }
  const data = [['8:00', '10:00'], bookables]
  // the bug lost a bookable in about half of the calls, so 50 calls catch it
  for (let i = 0; i < 50; i++) {
    const [, mutated] = mutate.call(context, data)
    assert.deepEqual(mutated.slice().sort(), bookables.slice().sort())
  }
  assert.end()
})
