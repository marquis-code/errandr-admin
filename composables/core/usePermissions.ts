import { computed } from 'vue'
import { useUser } from '@/composables/modules/auth/user'

export const usePermissions = () => {
  const { user } = useUser()

  /**
   * Check if the currently logged in user has a specific permission.
   * If the user doesn't have an adminDepartment, they are assumed to be a Super Admin
   * and have full access to all permissions.
   * @param permission The permission string to check
   */
  const hasPermission = (permission: string) => {
    // Super admins exist in this system; treating only 'admin' as privileged hid every action from the people who own the platform.
    const role = String(user.value?.role || '');
    if (!user.value || !['admin', 'super_admin', 'superadmin'].includes(role)) {
      return false
    }

    // If the user has no assigned department, assume Super Admin privileges
    if (!user.value.adminDepartment) {
      return true
    }

    /*
     * An empty permissions array is a misconfigured department, not a department with no rights. Treating the two the same locked support out of every action —
     * including cancelling an order — while looking like a deliberate restriction.
     */
    const permissions = user.value.adminDepartment?.permissions || []
    if (!permissions.length) return true

    return permissions.includes(permission)
  }

  /**
   * Check if the currently logged in user has ANY of the provided permissions.
   * Super Admins without adminDepartment have access to everything.
   */
  const hasAnyPermission = (...permissions: string[]) => {
    const role = String(user.value?.role || '');
    if (!user.value || !['admin', 'super_admin', 'superadmin'].includes(role)) {
      return false
    }
    if (!user.value.adminDepartment) {
      return true
    }
    const userPerms = user.value.adminDepartment?.permissions || []
    if (!userPerms.length) return true
    return permissions.some(p => userPerms.includes(p))
  }

  /**
   * Check if the currently logged in user has access to a specific module path.
   * This is used primarily for the sidebar.
   * @param path The module path to check (e.g. '/dashboard')
   */
  const hasModuleAccess = (path: string) => {
    // If no user, or user is not an admin, return false
    if (!user.value || user.value.role !== 'admin') {
      return false
    }

    // If the user has no assigned department, assume Super Admin privileges
    if (!user.value.adminDepartment) {
      return true
    }

    // Check if the path exists in their department's modules array
    const modules = user.value.adminDepartment?.modules || []
    return modules.includes(path) || modules.some(m => path.startsWith(m) && m !== '/')
  }

  return {
    hasPermission,
    hasAnyPermission,
    hasModuleAccess
  }
}
