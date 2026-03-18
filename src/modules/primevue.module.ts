import type { App } from 'vue'

import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'
import Button from 'primevue/button'
import Card from 'primevue/card'
import InputNumber from 'primevue/inputnumber'
import DataView from 'primevue/dataview'
import ConfirmDialog from 'primevue/confirmdialog'
import ConfirmationService from 'primevue/confirmationservice'

export const setPrimeVue = (app: App): void => {
  app.use(PrimeVue, {
    theme: {
      preset: Aura,
      options: {
        darkModeSelector: '.dark',
      }
    }
  })

  app.use(ConfirmationService)

  app.component('Button', Button)
  app.component('Card', Card)
  app.component('InputNumber', InputNumber)
  app.component('DataView', DataView)
  app.component('ConfirmDialog', ConfirmDialog)
}
