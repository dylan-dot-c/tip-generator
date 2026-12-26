import { useCounterStore } from '@/stores/counter'
import { setActivePinia, createPinia, storeToRefs } from 'pinia'
// in vue when u destructure u lose reactivity
// use storeToRefs to destructure state or getters

describe('Counter Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('count starts at 0', () => {
    const counter = useCounterStore()
    expect(counter.count).toBe(0)
  })

  it('computes double count from count', () => {
    const counter = useCounterStore()

    expect(counter.doubleCount).toBe(0)
    counter.$patch({ count: 2 })
    expect(counter.doubleCount).toBe(4)
  })

  it('increments count by 1', () => {
    const counter = useCounterStore()
    const { count, doubleCount } = storeToRefs(counter)
    const { increment } = counter

    increment()
    // count is now a ref so dereference with value
    expect(count.value).toBe(1)
    expect(doubleCount.value).toBe(2)
  })

  it('decrements count by 1', () => {
    const counter = useCounterStore()
    const { count } = storeToRefs(counter)
    const { decrement } = counter

    counter.$patch({ count: 1 })
    decrement()
    // count is now a ref so dereference with value
    expect(count.value).toBe(0)
  })

  it('count cannot go lower than 0', () => {
    const counter = useCounterStore()

    const { decrement } = counter

    decrement()
    expect(counter.count).toBe(0)
  })
})
