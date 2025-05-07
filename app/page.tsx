"use client";
import {
  Button,
  Container,
  Heading,
  Text,
  Flex,
  Card,
  Box,
  Separator,
  Badge,
} from "@radix-ui/themes";
import Link from "next/link";
import React from "react";
import Navbar from "./components/Navbar";
import useSWR from "swr";
import { PlusIcon, ClockIcon } from "lucide-react";
import formatDate from "@/util/dateFormatter";
import getStatusColor from "@/util/colorStats";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

const IssuesPage = () => {
  const { data: issues, error, isLoading } = useSWR("/api/get_issues", fetcher);

  return (
    <Box>
      <Navbar />

      <Container size="2" py="6">
        <Flex justify="between" align="center" mb="5">
          <Heading size="6">Issues</Heading>
          <Link href="/issues/new" passHref>
            <Button variant="solid" color="iris" size="3">
              <PlusIcon size={16} />
              <Text ml="2">New Issue</Text>
            </Button>
          </Link>
        </Flex>

        <Separator size="4" mb="4" />

        {isLoading && (
          <Card size="2" mt="4">
            <Text color="gray">Loading issues...</Text>
          </Card>
        )}

        {error && (
          <Card size="2" mt="4">
            <Text color="crimson">Error loading issues. Please try again.</Text>
          </Card>
        )}

        {issues && issues.length > 0 ? (
          <Flex direction="column" gap="3">
            {issues.map((issue: any) => (
              <Link
                href={`/issues/view/${issue.id}`}
                key={issue.id}
                style={{ textDecoration: "none" }}
              >
                <Card size="2" style={{ cursor: "pointer" }}>
                  <Flex justify="between" align="center">
                    <Box>
                      <Text weight="bold" size="3">
                        {issue.title}
                      </Text>
                      {issue.description && (
                        <Text color="gray" size="2" mt="1">
                          {issue.description.substring(0, 100)}
                          {issue.description.length > 100 ? "..." : ""}
                        </Text>
                      )}
                    </Box>
                    <Flex gap="2" align="center">
                      {issue.status && (
                        <Badge color={getStatusColor(issue.status)}>
                          {issue.status}
                        </Badge>
                      )}
                      {issue.createdAt && (
                        <Flex align="center" gap="1">
                          <ClockIcon size={14} />
                          <Text size="1" color="gray">
                            {formatDate(issue.createdAt)}
                          </Text>
                        </Flex>
                      )}
                    </Flex>
                  </Flex>
                </Card>
              </Link>
            ))}
          </Flex>
        ) : (
          !isLoading && (
            <Card size="2" mt="4">
              <Flex direction="column" align="center" justify="center" py="6">
                <Text color="gray" mb="4">
                  No issues found.
                </Text>
                <Link href="/issues/new" passHref>
                  <Button variant="outline" color="gray">
                    <PlusIcon size={16} />
                    <Text ml="2">Create your first issue</Text>
                  </Button>
                </Link>
              </Flex>
            </Card>
          )
        )}
      </Container>
    </Box>
  );
};

export default IssuesPage;
