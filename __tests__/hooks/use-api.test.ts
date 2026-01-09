import React, { useEffect } from "react";
import { render, waitFor } from "@testing-library/react";
import { useApi } from "@/hooks/use-api";

function TestHost({ onReady }: { onReady: (api: any) => void }) {
  const api = useApi();
  useEffect(() => {
    onReady(api);
  }, [api, onReady]);
  return null;
}

test('noop', () => {});
