import React from 'react'
import { FetchUserProvider } from '../contexts/fetch-user-context'
import UserTablePage from './user-table-page'

const UserTableContent = () => {
  return (
    <FetchUserProvider>
    <UserTablePage />
  </FetchUserProvider>
  )
}

export default UserTableContent