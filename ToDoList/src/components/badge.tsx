import { badgeSkeletonVariants, badgeVariants } from '../variants/badge-variants';
import Skeleton from './skeleton';
import Text from './text';
import { cx, type VariantProps } from 'class-variance-authority';



interface BadgeProps extends React.ComponentProps<"div">,
VariantProps<typeof badgeVariants>{
  loading?:boolean;
}

export default function Badge({
  variant,
  size,
  className,
  children,
  loading,
  ...props
}: BadgeProps){
  if (loading){
    return (
      <Skeleton
        rounded="full"
        className={cx(
          badgeVariants({variant: "none"}),
          badgeSkeletonVariants({size}),
          className
        )}
      />
    )
  }

  return (
    <div className={badgeVariants({variant,size,className})} {...props}>
      <Text variant="body-sm-bold" className={badgeVariants({variant})}>
        {children}
      </Text>
    </div>
  )
}