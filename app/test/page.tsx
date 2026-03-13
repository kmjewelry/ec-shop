import { supabase } from '@/lib/supabase'

export default async function ProductsPage() {

  const { data, error } = await supabase
    .from('products')
    .select('*')

  if (error) {
    return <div>Error: {error.message}</div>
  }

  return (
    <div>
      <h1>Products</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  )
}