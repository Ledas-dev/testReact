import { Input } from '../../components/Input/Input'
import { countNDS } from './store/NdsSlice'
import { useAppSelector, useAppDispatch } from '../../store/hook'
import { priceWithNDSScheme } from './schema/scheme'

const NDS: React.FC = () => {
  const priceWithNDS = useAppSelector(state => state.countNDS.priceWithNDS)
  const dispatch = useAppDispatch()

  const handleChildValue = (value: string): void => {
    dispatch(countNDS(value))
  }

  return (
    <div>
      <h2>NDS</h2>
      <Input 
        placeholder="Ввод суммы товара" 
        onSend={handleChildValue} 
        validationSchema={priceWithNDSScheme}
      ></Input>
      <h3>
        Подчет НДС
      </h3>
      <div>
        {priceWithNDS}
      </div>
    </div>
    
  )
}

export default NDS
