import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://yrozvobqewqnuuqxnnff.supabase.co'
const supabaseKey = 'sb_publishable_XbHIs1l1k2kAcwQLkTKj2A_nRN3BJeu'

const supabase = createClient(supabaseUrl, supabaseKey)

async function obtenerEstudiantes() {
  const { data, error } = await supabase
    .from('Estudiantes')
    .select('*')

  if (error) {
    console.log('Error:', error)
  } else {
    console.log('Datos de la tabla:', data)
  }
}

obtenerEstudiantes()