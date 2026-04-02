
import TrashIcon from '../assets/icons/Trash-Regular.svg?react';
import CheckIcon from '../assets/icons/Check-Regular.svg?react';
import PencilIcon from '../assets/icons/PencilSimple-Regular.svg?react';
import CheckCircleIcon  from '../assets/icons/CheckCircle-Fill.svg?react';
import ClipBoard   from '../assets/icons/ClipboardText.svg?react';
import SquareRegularIcon from '../assets/icons/Square-Regular.svg?react';
import CircleDutoneIcon from '../assets/icons/Circle-Dutone.svg?react';
import PlusRegularIcon from '../assets/icons/Plus-Regular.svg?react';
import Spinner from '../assets/icons/Spinner.svg?react';
import XRegular from '../assets/icons/X-Regular.svg?react';
import SquareDuotone from '../assets/icons/Square-Duotone.svg?react';
import CheckSquareIcon from '../assets/icons/CheckSquare-Fill.svg?react';

import Text from '../components/text'
import Icon from '../components/icon'
import Badge from '../components/badge';
import Button from '../components/button';
import ButtonIcon from '../components/button-icon';
import InputText from '../components/input-text';
import InputCheckbox from '../components/input-checkbox';
import Card from '../components/card';
import Container from '../components/container';
import Skeleton from '../components/skeleton';

export default function PageComponents() {
  return (
    <Container>
      <div className="grid gap-10">
        <div className="flex flex-col gap-2">
          <Text variant="body-sm-bold" className="text-pink-base">Olá Mundo!</Text>
          <Text className="text-green-base">Olá Mundo!</Text>
          <Text variant="body-md-bold">Olá Mundo!</Text>
        </div>

        <div className="flex gap-1">
          <Icon svg={TrashIcon} className="fill-green-base" />
          <Icon svg={CheckIcon} className="fill-green-base" />
          <Icon svg={PencilIcon} className="fill-green-base" />
          <Icon svg={CheckCircleIcon} className="fill-green-base" />
          <Icon svg={ClipBoard} className="fill-green-base" />
          <Icon svg={SquareRegularIcon} className="fill-green-base" />
          <Icon svg={CircleDutoneIcon} className="fill-green-base" />
          <Icon svg={PlusRegularIcon} className="fill-green-base" />
          <Icon svg={Spinner} className="fill-green-base" animate />
          <Icon svg={XRegular} className="fill-green-base" />
          <Icon svg={SquareDuotone} className="fill-green-base" />
          <Icon svg={CheckSquareIcon} className="fill-green-base" />
        </div>

        <div className='space-x-2'>
          <Badge variant="secondary">5</Badge>
          <Badge variant="primary">2 de 5</Badge>
          <Badge loading>5</Badge>
        </div>

        <div>
          <Button
            handling
            icon={PlusRegularIcon}>
            Nova Tarefa
          </Button>
        </div>

        <div>
          <ButtonIcon icon={TrashIcon}/>
          <ButtonIcon icon={TrashIcon} variant="secondary" />
          <ButtonIcon icon={TrashIcon} variant="tertiary" />
          <ButtonIcon icon={TrashIcon} loading />
          <ButtonIcon icon={TrashIcon} handling />
        </div>

        <div>
          <InputText/>
        </div>

        <div>
          <InputCheckbox/>

          <InputCheckbox loading/>
        </div>

        <div>
          <Card size="md">Apenas um trago</Card>
        </div>

        <div className="space-y-2">
          <Skeleton className='h-6' />
          <Skeleton className='h-6' />
          <Skeleton className='w-96 h-6' />
        </div>


      </div>
    </Container>
  )
}