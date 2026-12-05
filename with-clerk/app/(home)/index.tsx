import { useAuth, useUser } from '@clerk/expo'
import { useEffect, useState } from 'react'
import { ScrollView, StyleSheet, Text, View } from 'react-native'

import { UserButton } from '../../components/UserButton'

export default function Home() {
  const { getToken } = useAuth()
  const { user } = useUser()
  const [data, setData] = useState()
  const [error, setError] = useState<Error>()

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Native apps don't send session cookies, so pass the session token
        // for the server middleware to verify.
        const token = await getToken()
        const response = await fetch('/api', {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }
        setData(await response.json())
      } catch (e) {
        setError(e as Error)
      }
    }
    void fetchData()
  }, [getToken])

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.main}>
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.title}>Welcome</Text>
            <Text style={styles.email}>{user?.primaryEmailAddress?.emailAddress}</Text>
          </View>
          <UserButton />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>API Response</Text>
          {error !== undefined && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>Error: {error.message}</Text>
            </View>
          )}
          {Boolean(data) && (
            <View style={styles.dataContainer}>
              <Text style={styles.dataText}>{JSON.stringify(data, null, 2)}</Text>
            </View>
          )}
          {!data && !error && (
            <Text style={styles.loadingText}>Loading...</Text>
          )}
        </View>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f7',
  },
  contentContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 32,
  },
  main: {
    maxWidth: 640,
    width: '100%',
    marginHorizontal: 'auto',
    gap: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    backgroundColor: '#ffffff',
    padding: 32,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1a1a1a',
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  email: {
    fontSize: 16,
    color: '#666666',
    fontWeight: '500',
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    gap: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  errorContainer: {
    backgroundColor: '#fff5f5',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#feb2b2',
  },
  errorText: {
    color: '#c53030',
    fontSize: 14,
  },
  dataContainer: {
    backgroundColor: '#f9f9f9',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  dataText: {
    fontFamily: 'monospace',
    fontSize: 14,
    color: '#1a1a1a',
  },
  loadingText: {
    color: '#666666',
    fontSize: 14,
    fontStyle: 'italic',
  },
});