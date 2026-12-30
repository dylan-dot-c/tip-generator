import { render, fireEvent, screen } from '@testing-library/vue'
import App from '@/App.vue'
import { createPinia } from 'pinia'
import useFormStore from '@/stores/form'

describe('App renders', () => {
  beforeEach(() => {
    render(App, {
      global: {
        plugins: [createPinia()]
      }
    })
  })

  it('Shows initial text', () => {
    screen.getByText('Bill')
  })

  it('Calculates tips', async () => {
    const billInput = screen.getByLabelText('Bill')
    const peopleInput = screen.getByLabelText('Number Of People')
    const button = screen.getByText('10%')
    const btn2 = screen.getByText('25%')

    await fireEvent.update(billInput, '100')
    await fireEvent.update(peopleInput, '2')

    await fireEvent.click(button)
    expect(screen.getByText('$5.00'))
    expect(screen.getByText('$55.00'))

    await fireEvent.click(btn2)

    expect(screen.getByText('$12.50'))
    expect(screen.getByText('$62.50'))
  })

  it('Uses custom tips', async () => {
    const customInput = screen.getByPlaceholderText('Custom')
    const peopleInput = screen.getByLabelText('Number Of People')
    const billInput = screen.getByLabelText('Bill')

    await fireEvent.update(billInput, '100')
    await fireEvent.click(customInput)
    await fireEvent.update(customInput, '8')
    await fireEvent.update(peopleInput, '1')

    expect(screen.getByText('$8.00')).toBeTruthy()
    expect(screen.getByText('$108.00')).toBeTruthy()
  })

  it('resets the form and results', async () => {
    // cant use store here, you have to interact as how I user would do it
    // for these tests
    // check that reset button is disabled
    // check that its enabled after data is ready
    // check that everything is 0 after reset
    const customInput = screen.getByPlaceholderText('Custom') as HTMLInputElement
    const peopleInput = screen.getByLabelText('Number Of People') as HTMLInputElement
    const billInput = screen.getByLabelText('Bill') as HTMLInputElement
    const button = screen.getByText('10%')
    const reset = screen.getByText(/reset/i) as HTMLButtonElement

    expect(reset.disabled).toBe(true)

    await fireEvent.update(billInput, '100')
    await fireEvent.click(button)
    await fireEvent.update(peopleInput, '2')

    expect(screen.getByText('$55.00')).toBeTruthy()
    expect(screen.getByText('$5.00')).toBeTruthy()
    expect(reset.disabled).toBe(false)

    await fireEvent.click(reset)

    expect(billInput.value).toBe('0')
    expect(peopleInput.value).toBe('0')
    expect(customInput.value).toBe('0')

    // get multiple items by text
    expect(screen.getAllByText('$0.00')).toHaveLength(2)
  })
})
