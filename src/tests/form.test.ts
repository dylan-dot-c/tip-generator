import { setActivePinia, createPinia } from 'pinia'
import useFormStore from '@/stores/form'

const data = {
  persons: 0,
  tipPercentage: 0,
  bill: 0,
  useCustom: false,
  customPercentage: 0,
  error: {
    persons: '',
    tipPercentage: '',
    bill: ''
  }
}

describe('Form Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('All values start at default', () => {
    const store = useFormStore()

    expect(store.data).toStrictEqual(data)
  })

  it('calculates per-person pay correctly', () => {
    const store = useFormStore()

    store.$patch({
      data: {
        bill: 1000,
        persons: 2,
        tipPercentage: 10
      }
    })

    expect(store.perPersonPay).toBe(550)

    store.$patch({
      data: {
        bill: 65.89,
        persons: 4,
        tipPercentage: 9
      }
    })

    expect(store.perPersonPay).toBeCloseTo(17.95, 1)
  })

  it('uses custom tip when selected', () => {
    const store = useFormStore()

    store.$patch({
      data: {
        bill: 100,
        persons: 2,
        tipPercentage: 10,
        customPercentage: 12,
        useCustom: true
      }
    })

    expect(store.perPersonPay).toBe(56)
    expect(store.tipPerPerson).toBe(6)

    store.$patch({
      data: {
        bill: 129,
        persons: 3,
        tipPercentage: 10,
        customPercentage: 0,
        useCustom: true
      }
    })

    expect(store.tipPerPerson).toBe(0)
    expect(store.perPersonPay).toBeCloseTo(43)
  })

  it('uses no tip when tip is zero(0)', () => {
    const store = useFormStore()

    store.$patch({
      data: {
        bill: 100,
        persons: 2,
        tipPercentage: 0,
        customPercentage: 10,
        useCustom: false
      }
    })

    expect(store.tipPerPerson).toBe(0)
    expect(store.perPersonPay).toBe(50)
  })

  it('uses normal tip when no custom tip is selected', () => {
    const store = useFormStore()

    store.$patch({
      data: {
        bill: 120,
        persons: 2,
        tipPercentage: 20,
        customPercentage: 10,
        useCustom: false
      }
    })

    expect(store.tipPerPerson).toBe(12)
    expect(store.perPersonPay).toBe(72)
  })

  it("Doesn't compute when dividing by 0", () => {
    const store = useFormStore()

    store.$patch({
      data: {
        bill: 100,
        persons: 0,
        tipPercentage: 20,
        customPercentage: 10,
        useCustom: false
      }
    })

    // make sure to use tipPerPerson to trigger the computed value

    expect(store.tipPerPerson).toBe(0)
    expect(store.data.error.persons).toEqual("Can't be zero")
  })

  it('checks that zeros values return 0', () => {
    const store = useFormStore()

    store.$patch({
      data: {
        bill: 0,
        persons: 0,
        tipPercentage: 0,
        customPercentage: 0,
        useCustom: false
      }
    })

    expect(store.perPersonPay).toBe(0)
    expect(store.tipPerPerson).toBe(0)
  })

  it('resets the data', () => {
    const store = useFormStore()

    store.reset()

    expect(store.data).toStrictEqual(data)
  })
})
