import { render } from '@testing-library/vue'
import App from '@/App.vue'
import { createPinia } from 'pinia'

test('it should render', () => {
  const { getByText } = render(App, {
    global: {
      plugins: [createPinia()]
    }
  })

  getByText('Bill')
})
