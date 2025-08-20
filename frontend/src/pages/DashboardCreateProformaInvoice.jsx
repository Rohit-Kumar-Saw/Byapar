import React from 'react'
import CreateInvoicePages from '../components/CreateInvoicePages'

const DashboardCreateProformaInvoice = () => {
  return (
      <main className='max-h-screen flex w-full overflow-auto'>
          <section className='w-3/15 bg-yellow-200 h-screen overflow-hidden'>
              sidebar
          </section>
          <section className=' w-full bg-gray-100  h-screen p-2'>
              <div className=' border border-zinc-300 h-full rounded-md bg-white overflow-auto hide-scroll'>
                  <CreateInvoicePages title={"Proforma Invoice"} />
              </div>

          </section>
      </main>
  )
}

export default DashboardCreateProformaInvoice