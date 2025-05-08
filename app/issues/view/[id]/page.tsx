import Navbar from "@/app/components/Navbar";
import prisma from "@/prisma/client";
import React from "react";
import DOMPurify from "isomorphic-dompurify";
import { marked } from "marked";
import Link from "next/link";

import {
  Box,
  Container,
  Heading,
  Text,
  Flex,
  Card,
  Badge,
  Separator,
  Button,
  Avatar,
  Grid,
  ScrollArea,
} from "@radix-ui/themes";
import { ArrowLeftIcon, CalendarIcon, ClockIcon, TagIcon } from "lucide-react";

// Updated Props type to match Next.js 15's PageProps requirements

const ViewNote = async ({ params }: { params: Promise<{ id: string }> }) => {
  const issueId = (await params).id;
  const issue = await prisma.issue.findUnique({
    where: {
      id: Number(issueId),
    },
  });

  const rawHtml = issue?.description ? await marked(issue.description) : "";
  const safeHtml = DOMPurify.sanitize(rawHtml);

  function html() {
    if (!issue || !issue.description) {
      return "something went wrong";
    } else {
      return marked(issue.description);
    }
  }

  if (!issue) {
    return (
      <Box>
        <Navbar />
        <Container size="2" py="6">
          <Card size="3">
            <Flex direction="column" align="center" justify="center" py="6">
              <Heading size="5" color="crimson" mb="3">
                Issue Not Found
              </Heading>
              <Text color="gray" mb="4">
                The issue you're looking for doesn't exist or has been removed.
              </Text>
              <Link href="/issues" passHref>
                <Button variant="soft" color="gray">
                  <ArrowLeftIcon size={16} />
                  <Text ml="2">Back to Issues</Text>
                </Button>
              </Link>
            </Flex>
          </Card>
        </Container>
      </Box>
    );
  }

  const formatDate = (dateString: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(dateString));
  };

  // Helper function to determine badge color based on status
  const getStatusColor = (status: string | null) => {
    if (!status) return "gray";

    status = status.toLowerCase();
    if (status === "open" || status === "active") return "green";
    if (status === "in progress") return "blue";
    if (status === "pending") return "amber";
    if (status === "closed" || status === "resolved") return "gray";
    if (status === "urgent") return "crimson";
    return "gray";
  };

  return (
    <Box>
      <Navbar />
      <Container size="2" py="6">
        {/* Back button */}
        <Flex mb="4">
          <Link href="/issues" passHref>
            <Button variant="ghost" color="gray" size="2">
              <ArrowLeftIcon size={16} />
              <Text ml="2">Back to Issues</Text>
            </Button>
          </Link>
        </Flex>

        {/* Issue header */}
        <Card size="3" mb="4">
          <Flex direction="column" gap="3">
            <Flex justify="between" align="start" gap="4">
              <Box>
                <Heading size="6" mb="1">
                  {issue.title}
                </Heading>
                <Flex gap="2" align="center" mb="1">
                  <Badge size="1" color={getStatusColor(issue.status)}>
                    {issue.status || "No Status"}
                  </Badge>
                  <Flex align="center" gap="1">
                    <ClockIcon size={14} />
                    <Text size="1" color="gray">
                      Created:{" "}
                      {issue.createdAt
                        ? formatDate(issue.createdAt)
                        : "Unknown"}
                    </Text>
                  </Flex>
                </Flex>
                {issue.updatedAt &&
                  issue.updatedAt.toString() !==
                    issue.createdAt?.toString() && (
                    <Flex align="center" gap="1">
                      <CalendarIcon size={14} />
                      <Text size="1" color="gray">
                        Updated: {formatDate(issue.updatedAt)}
                      </Text>
                    </Flex>
                  )}
              </Box>

              {/* Assigned user if any */}
              {/* {issue.assignedToUserId && (
                <Box>
                  <Flex align="center" gap="2">
                    <Avatar
                      size="2"
                      fallback={issue.assignedToUserId.substring(0, 2)}
                      color="indigo"
                    />
                    <Text size="2">Assigned to: {issue.assignedToUserId}</Text>
                  </Flex>
                </Box>
              )} */}
            </Flex>

            <Separator size="4" />

            {/* Issue description */}
            <ScrollArea
              type="auto"
              scrollbars="vertical"
              style={{ maxHeight: "400px" }}
            >
              <Box py="2">
                {issue.description ? (
                  <div dangerouslySetInnerHTML={{ __html: safeHtml }} />
                ) : (
                  <Text
                    as="p"
                    size="3"
                    color="gray"
                    style={{ fontStyle: "italic" }}
                  >
                    No description provided for this issue.
                  </Text>
                )}
              </Box>
            </ScrollArea>
          </Flex>
        </Card>

        {/* Actions footer */}
        <Flex gap="3" mt="4" justify="end">
          <Link href={`/issues/edit/${issueId}`} passHref>
            <Button variant="soft" color="blue">
              Edit Issue
            </Button>
          </Link>
          <Button variant="soft" color="crimson">
            Delete Issue
          </Button>
        </Flex>
      </Container>
    </Box>
  );
};

export default ViewNote;
