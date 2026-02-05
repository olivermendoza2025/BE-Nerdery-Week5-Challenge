import { Exclude, Expose } from 'class-transformer'

@Exclude()
export class AuthResponseDto {
  @Expose()
  readonly user!: {
    id: string
    name: string
    email: string
    role: string
  }

  @Expose()
  readonly token!: string
}
