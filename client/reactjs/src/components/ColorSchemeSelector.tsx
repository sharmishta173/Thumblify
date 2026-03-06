import {colorSchemes} from '../assets/assets'

const ColorSchemeSelector = ({value, onChange} : {value: string; onChange: (color: string)=>void}) => {

  return (
    <div className='space-y-3'>
      <label className='block text-sm font-medium text-zinc-200'>Color Scheme</label>

      <div className="grid grid-cols-6 gap-3">
        {colorSchemes.map((schema) => (
          <button
            key={schema.id}
            title={schema.name}
            onClick={() => onChange(schema.id)}
            style={{ backgroundColor: schema.id }}
            className={`relative h-10 w-10 rounded-lg transition-all overflow-hidden border-2 ${
              value === schema.id ? 'ring-2 ring-pink-500 border-blue-500' : 'border-transparent'
            }`}
          >
            <div className="flex h-full w-full">
              {schema.colors.map((color: string, i: number) => (
                <div
                  key={i}
                  className="flex-1"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </button>
        ))}
      </div>
      <p className='text-xs text-zinc-400'>Selected: {colorSchemes.find((s)=> s.id === value)?.name}</p>
    </div>
  )
}

export default ColorSchemeSelector
